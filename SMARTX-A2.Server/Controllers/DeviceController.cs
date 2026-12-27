using Microsoft.AspNetCore.Mvc;
using SMARTX_A2.Server.Models;
using SMARTX_A2.Server.Services;

namespace SMARTX_A2.Server.Controllers
{
    [ApiController]
    [Route("api/devices")]
    public class DeviceController : ControllerBase
    {
        private readonly CommandStreamService _service;

        public DeviceController(CommandStreamService service)
        {
            _service = service;
        }

        [HttpGet]
        public IActionResult GetDevices()
        {
            return Ok(_service.GetAllDevices());
        }

        [HttpPost("register-samples")]
        public IActionResult RegisterSampleDevices()
        {
            _service.RegisterDevice(new SensorDevice
            {
                DeviceId = "ESP32-001",
                MacAddress = "AA:BB:CC:DD:EE:01",
                Location = "Room 1",
                Category = "Environmental",
                IsOnline = true,
                LastSeen = DateTime.Now
            });

            _service.RegisterDevice(new SensorDevice
            {
                DeviceId = "ESP32-002",
                MacAddress = "AA:BB:CC:DD:EE:02",
                Location = "Zone 2",
                Category = "Power Consumption",
                IsOnline = true,
                LastSeen = DateTime.Now
            });

            return Ok(_service.GetAllDevices());
        }
    }
}