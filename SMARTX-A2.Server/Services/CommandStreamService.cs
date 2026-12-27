
using SMARTX_A2.Server.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net.Sockets;

namespace SMARTX_A2.Server.Services
{
    public class CommandStreamService
    {
        private readonly object _lock = new();

        // FIFO queue for normal telemetry
        private readonly Queue<ITelemetryPacket>
            _telemetryQueue = new();

        // Priority queue for critical telemetry
        private readonly PriorityQueue<ITelemetryPacket, int> _criticalQueue = new();

        // Stack for Undo functionality
        private readonly Stack<DeviceCommand>
            _commandHistory = new();

        // Dictionary for fast device lookup
        private readonly Dictionary<string, SensorDevice>
            _devices = new();

        // Historical telemetry ordered by timestamp
        private readonly SortedDictionary<DateTime, List<ITelemetryPacket>> _history = new();

        // Prevents duplicate active alerts
        private readonly HashSet<string> _activeAlerts = new();

        // Stores the simulated state of each pump and relay
        private readonly Dictionary<string, string> _actuatorStates = new();

        // Dictionary to store alert details for each device and alert type
        private readonly Dictionary<string, DeviceAlert> _alertDetails = new();

        // Stack to keep track of previous actuator states for undo functionality
        private readonly Stack<string> _previousStates = new();

        public List<SensorDevice> GetAllDevices()
        {
            lock (_lock)
            {
                return _devices.Values.ToList();
            }
        }
        public void EnqueueTelemetry(ITelemetryPacket packet)
        {
            lock (_lock)
            {
                if (IsCritical(packet))
                {
                    // Lower priority number = more urgent
                    _criticalQueue.Enqueue(packet, 0);
                }
                else
                {
                    _telemetryQueue.Enqueue(packet);
                }
            }
        }

        public ITelemetryPacket? GetNextTelemetry()
        {
            lock (_lock)
            {
                if (_criticalQueue.Count > 0)
                {
                    return _criticalQueue.Dequeue();
                }

                if (_telemetryQueue.Count > 0)
                {
                    return _telemetryQueue.Dequeue();
                }

                return null;
            }
        }

        private static bool IsCritical(ITelemetryPacket packet)
        {
            if (packet.MetricName == "SoilMoisture"
                && double.TryParse(
                    packet.UntypedValue?.ToString(),
                    out double moisture))
            {
                return moisture < 10;
            }

            if (packet.MetricName == "PowerWatts"
                && double.TryParse(
                    packet.UntypedValue?.ToString(),
                    out double power))
            {
                return power > 5000;
            }

            return false;
        }

        public void RecordCommand(DeviceCommand command)
        {
            lock (_lock)
            {
                _commandHistory.Push(command);
            }
        }

        public DeviceCommand? UndoLastCommand()
        {
            lock (_lock)
            {
                if (_commandHistory.Count == 0 ||
                    _previousStates.Count == 0)
                {
                    return null;
                }

                DeviceCommand command = _commandHistory.Pop();
                string previousState = _previousStates.Pop();

                string key = $"{command.DeviceId}:{command.CommandType}";

                _actuatorStates[key] = previousState;

                return command;
            }
        }

        public void RegisterDevice(SensorDevice device)
        {
            lock (_lock)
            {
                _devices[device.DeviceId] = device;
            }
        }

        public SensorDevice? GetDevice(string deviceId)
        {
            lock (_lock)
            {
                return _devices.TryGetValue(
                    deviceId, out var device)
                    ? device
                    : null;
            }
        }

        public void RecordTelemetryHistory(ITelemetryPacket packet)
        {
            lock (_lock)
            {
                if (!_history.TryGetValue(packet.Timestamp, out var readings))
                {
                    readings = new List<ITelemetryPacket>();
                    _history[packet.Timestamp] = readings;
                }

                readings.Add(packet);
                Console.WriteLine(
                    $"History count after saving: {_history.Values.Sum(r => r.Count)}");
            }
        }

        public List<ITelemetryPacket> GetHistory()
        {
            lock (_lock)
            {
                return _history.Values
                    .SelectMany(readings => readings)
                    .ToList();
            }
        }

        public List<DeviceCommand> GetCommandHistory()
        {
            lock (_lock)
            {
                return _commandHistory.ToList();
            }
        }

        public bool AddActiveAlert(
            string deviceId, string alertType)
        {
            lock (_lock)
            {
                return _activeAlerts.Add(
                    $"{deviceId}:{alertType}");
            }
        }

        public bool ResolveAlert(
            string deviceId, string alertType)
        {
            lock (_lock)
            {
                return _activeAlerts.Remove(
                    $"{deviceId}:{alertType}");
            }
        }

        public int PendingTelemetryCount
        {
            get
            {
                lock (_lock)
                {
                    return _telemetryQueue.Count
                        + _criticalQueue.Count;
                }
            }
        }

        // Simulates the processing of a command and updates the actuator state
        public string ProcessCommand(DeviceCommand command)
        {
            lock (_lock)
            {
                string key = $"{command.DeviceId}:{command.CommandType}";

                string currentState = _actuatorStates.TryGetValue(
                    key, out var state) ? state : "Off";

                string newState;

                if (command.CommandType == "Pump")
                {
                    if (command.NewValue != "On" &&
                        command.NewValue != "Off")
                    {
                        throw new ArgumentException("Invalid pump command.");
                    }

                    newState = command.NewValue;
                }
                else if (command.CommandType == "Relay")
                {
                    newState = currentState == "On" ? "Off" : "On";
                }
                else
                {
                    throw new ArgumentException("Unknown command type.");
                }

                _actuatorStates[key] = newState;

                // Records the command for the Undo feature
                _commandHistory.Push(command);

                _previousStates.Push(currentState);

                return newState;
            }
        }

        // Processes telemetry and generates alerts if necessary
        public void ProcessTelemetry(ITelemetryPacket packet)
        {
            RecordTelemetryHistory(packet);

            if (packet.MetricName == "SoilMoisture" &&
                double.TryParse(
                    packet.UntypedValue?.ToString(),
                    out double moisture) &&
                moisture < 10)
            {
                CreateAlert(
                    packet.DeviceId,
                    "CriticalMoisture",
                    "Soil moisture is critically low. Check irrigation immediately.");
            }
        }


        public DeviceAlert? CreateAlert(
            string deviceId,

            string alertType,
            
            string message)

        {
            lock (_lock)
            {
                string key = $"{deviceId}:{alertType}";

                // Prevent duplicate active alerts
                if (!_activeAlerts.Add(key))
                {
                    return null;
                }

                var alert = new DeviceAlert
                {
                    DeviceId = deviceId,
                    AlertType = alertType,
                    Message = message,
                    Timestamp = DateTime.UtcNow
                };

                _alertDetails[key] = alert;

                return alert;
            }
        }

        public List<DeviceAlert> GetActiveAlerts()
        {
            lock (_lock)
            {
                return _alertDetails.Values.ToList();
            }
        }

    }
}
