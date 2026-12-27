
using SMARTX_A2.Server.Models;
using System;
using System.Collections.Generic;
using System.Linq;

namespace SMARTX_A2.Server.Services
{
    public class RecommendationService
    {
        public List<object> GenerateRecommendations(
            List<ITelemetryPacket> history)
        {
            var suggestions = history.Select(packet =>
            {
                double.TryParse(
                    packet.UntypedValue?.ToString(),
                    out double value);

                string severity = "Normal";
                string insight = "Reading is within the configured limits.";
                string action = "Continue monitoring this device.";

                if (packet.MetricName == "SoilMoisture")
                {
                    if (value < 10)
                    {
                        severity = "Critical";
                        insight = "Soil moisture is critically low.";
                        action = "Check the irrigation system immediately.";
                    }
                    else if (value < 20)
                    {
                        severity = "Warning";
                        insight = "Soil moisture is low.";
                        action = "Consider watering the plants.";
                    }
                }
                else if (packet.MetricName == "PowerWatts")
                {
                    if (value > 5000)
                    {
                        severity = "Critical";
                        insight = "Power consumption is unusually high.";
                        action = "Inspect the device and its electrical connections.";
                    }
                    else if (value > 3000)
                    {
                        severity = "Warning";
                        insight = "Power consumption is elevated.";
                        action = "Monitor power usage for unusual activity.";
                    }
                }

                return (object)new
                {
                    packet.DeviceId,
                    packet.MetricName,
                    Value = packet.UntypedValue,
                    packet.Timestamp,
                    Severity = severity,
                    Insight = insight,
                    SuggestedAction = action
                };
            }).ToList();

            return suggestions;
        }
    }
}
