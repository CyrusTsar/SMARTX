using Microsoft.AspNetCore.Mvc;
using SMARTX_A2.Server.Models;

namespace SMARTX_A2.Server.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AddSensorController : ControllerBase
    {
        [HttpPost]
        public IActionResult AddSensor(
            [FromForm] string deviceId,
            [FromForm] string location,
            [FromForm] string category)
        {
            var sensor = new Sensors
            {
                Id = SensorController.SensorData.Count + 1,
                DeviceId = deviceId,
                Location = location,
                Category = category
            };

            SensorController.SensorData.Add(sensor);

            return Ok(sensor);
        }
    }
}