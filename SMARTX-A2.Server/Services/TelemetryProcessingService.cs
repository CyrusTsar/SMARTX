
using SMARTX_A2.Server.Models;
using System;

namespace SMARTX_A2.Server.Services
{
    public class TelemetryProcessingService
    {
        private readonly CommandStreamService _commandStreamService;
        private readonly AlertService _alertService;

        public TelemetryProcessingService(
            CommandStreamService commandStreamService,
            AlertService alertService)
        {
            _commandStreamService = commandStreamService;
            _alertService = alertService;
        }

        public void ProcessTelemetry(ITelemetryPacket packet)
        {
            // Record the telemetry reading in history
            _commandStreamService.RecordTelemetryHistory(packet);

            if (!double.TryParse(
                packet.UntypedValue?.ToString(),
                out double value))
            {
                return;
            }

            // Detect critically low soil moisture
            if (packet.MetricName == "SoilMoisture")
            {
                if (value < 10)
                {
                    _alertService.CreateAlert(
                        packet.DeviceId,
                        "CriticalMoisture",
                        "Soil moisture is critically low. Check irrigation immediately.");
                }
                else
                {
                    _alertService.ResolveAlert(
                        packet.DeviceId,
                        "CriticalMoisture");
                }
            }

            // Detect excessive power consumption
            if (packet.MetricName == "PowerWatts")
            {
                if (value > 5000)
                {
                    _alertService.CreateAlert(
                        packet.DeviceId,
                        "CriticalPower",
                        "Power consumption is critically high. Inspect the device.");
                }
                else
                {
                    _alertService.ResolveAlert(
                        packet.DeviceId,
                        "CriticalPower");
                }
            }
        }
    }
}
