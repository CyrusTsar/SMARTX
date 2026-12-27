
using SMARTX_A2.Server.Models;
using System.Collections.Generic;
using System.Linq;

namespace SMARTX_A2.Server.Services
{
    public class AlertService
    {
        private readonly object _lock = new();

        private readonly Dictionary<string, DeviceAlert> _activeAlerts = new();

        public DeviceAlert CreateAlert(
            string deviceId,
            string alertType,
            string message)
        {
            lock (_lock)
            {
                string key = $"{deviceId}:{alertType}";

                if (_activeAlerts.TryGetValue(key, out var existing))
                {
                    return existing;
                }

                var alert = new DeviceAlert
                {
                    DeviceId = deviceId,
                    AlertType = alertType,
                    Message = message,
                    Timestamp = DateTime.UtcNow
                };

                _activeAlerts[key] = alert;

                return alert;
            }
        }

        public List<DeviceAlert> GetActiveAlerts()
        {
            lock (_lock)
            {
                return _activeAlerts.Values.ToList();
            }
        }

        public bool ResolveAlert(string deviceId, string alertType)
        {
            lock (_lock)
            {
                string key = $"{deviceId}:{alertType}";
                return _activeAlerts.Remove(key);
            }
        }
    }
}
