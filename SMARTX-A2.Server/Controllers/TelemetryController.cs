using Microsoft.AspNetCore.Mvc;
using SMARTX_A2.Server.AVL_Tree;
using SMARTX_A2.Server.Models;
using SMARTX_A2.Server.Services;

namespace SMARTX_A2.Server.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TelemetryController : ControllerBase
    {
        private readonly AVLTree _avlTree;

        private readonly TelemetryProcessingService _processingService;

        public TelemetryController(
            TelemetryProcessingService processingService,
             AVLTree avlTree)
        {
            _processingService = processingService;
            _avlTree = avlTree;
        }
        private static readonly List<Telemetry> TelemetryData =
        [
            new()
            {
                Id = 1,
                DeviceId = "ESP32-001",
                Temperature = 25.4,
                Humidity = 60,
                Timestamp = DateTime.Now
            }
        ];


        [HttpGet]
        public IActionResult GetTelemetry()
        {
            return Ok(TelemetryData);
        }

        [HttpPost("ingest")]
        public IActionResult AddTelemetry(
        [FromBody] HistoricalTelemetryRequest reading)
        {
            _avlTree.Insert(
                reading.Timestamp,
                reading.Moisture,
                reading.SensorId);

            return Ok("Telemetry reading added successfully.");
        }

        [HttpGet("historical-logs")]
        public IActionResult GetHistoricalLogs(
    [FromQuery] int sensorId,
    [FromQuery] DateTime startTime,
    [FromQuery] DateTime endTime)
        {
            if (startTime > endTime)
            {
                return BadRequest("Start time cannot be after end time.");
            }

            var results = _avlTree.SearchRange(startTime, endTime)
                .Where(x => x.SensorId == sensorId)
                .Select(x => new
                {
                    sensorId = x.SensorId,
                    timestamp = x.Timestamp,
                    moisture = x.Moisture
                })
                .ToList();

            return Ok(results);
        }

        //Generics
        [HttpGet("packets")]
        public IActionResult GetPackets()
        {
            var tempPacket = new TelemetryPacket<double>
            {
                DeviceId = "ESP32-001",
                MetricName = "Temperature",
                Value = 25.4,
                Timestamp = DateTime.Now
            };

            var humidityPacket = new TelemetryPacket<int>
            {
                DeviceId = "ESP32-001",
                MetricName = "Humidity",
                Value = 60,
                Timestamp = DateTime.Now
            };

            var switchPacket = new TelemetryPacket<bool>
            {
                DeviceId = "ESP32-001",
                MetricName = "SwitchState",
                Value = true,
                Timestamp = DateTime.Now
            };

            return Ok(new
            {
                tempPacket,
                humidityPacket,
                switchPacket
            });
        }
        // Advanced Arrays and Lists
        [HttpGet("history")]
        public IActionResult GetHistoricalTelemetry()
        {
            double[,] historicalTelemetry =
            {
                { 25.4, 60 },
                { 26.1, 62 },
                { 27.3, 65 }
            };

            List<Telemetry> telemetryList = new();

            for (int i = 0; i < historicalTelemetry.GetLength(0); i++)
            {
                telemetryList.Add(new Telemetry
                {
                    Id = i + 1,
                    DeviceId = "ESP32-001",
                    Temperature = historicalTelemetry[i, 0],
                    Humidity = historicalTelemetry[i, 1],
                    Timestamp = DateTime.Now
                });
            }

            return Ok(telemetryList);
        }
    }
}