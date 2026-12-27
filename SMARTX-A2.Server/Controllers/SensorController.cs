using Microsoft.AspNetCore.Mvc;
using SMARTX_A2.Server.Models;

namespace SMARTX_A2.Server.Controllers
{
        [ApiController]
        [Route("api/[controller]")]
        public class SensorController : ControllerBase
        {
        public static readonly List<Sensors> SensorData =
 [
     new()
    {
        Id = 1,
        DeviceId = "ESP32-001",
        Location = "Room",
        Category = "Environmental"
    },

    new()
    {
        Id = 2,
        DeviceId = "ESP32-002",
        Location = "Zone",
        Category = "Power Consumption"
    }
 ];

        [HttpGet]
            public IActionResult GetSensors()
            {
                return Ok(SensorData);
            }

        [HttpDelete("{id}")]
        public IActionResult DeleteSensor(int id)
        {
            var sensor = SensorData.FirstOrDefault(s => s.Id == id);

            if (sensor == null)
            {
                return NotFound();
            }

            SensorData.Remove(sensor);

            return NoContent();
        }
    }
    }