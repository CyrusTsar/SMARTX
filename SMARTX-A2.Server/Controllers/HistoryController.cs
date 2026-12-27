
using Microsoft.AspNetCore.Mvc;
using SMARTX_A2.Server.Models;
using SMARTX_A2.Server.Services;

namespace SMARTX_A2.Server.Controllers
{
    [ApiController]
    [Route("api/history")]
    public class HistoryController : ControllerBase
    {
        private readonly CommandStreamService _service;

        public HistoryController(CommandStreamService service)
        {
            _service = service;
        }

        [HttpGet]
        public IActionResult GetHistory()
        {
            var history = _service.GetHistory();

            Console.WriteLine($"History count on GET: {history.Count}");

            return Ok(history);
        }

        [HttpPost("register-samples")]
        public IActionResult RegisterSampleTelemetry()
        {
            var packet1 = new TelemetryPacket<double>
            {
                DeviceId = "ESP32-001",
                MetricName = "SoilMoisture",
                Value = 25.5,
                Timestamp = DateTime.Now
            };

            var packet2 = new TelemetryPacket<double>
            {
                DeviceId = "ESP32-002",
                MetricName = "PowerWatts",
                Value = 450,
                Timestamp = DateTime.Now
            };

            _service.RecordTelemetryHistory(packet1);
            _service.RecordTelemetryHistory(packet2);

            return Ok(new
            {
                message = "Sample telemetry recorded.",
                readings = new[] { packet1, packet2 }
            });
        }
    }
}
