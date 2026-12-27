using Microsoft.AspNetCore.Mvc;
using SMARTX_A2.Server.Models;

namespace SMARTX.Server.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AttachmentController : ControllerBase
    {
        public static readonly List<Uploads> AttachmentData =
 [
     new()
    {
        Id = 1,
        DeviceId = "ESP32-001",
        Photo = "deployment-photo.jpg",
        ConfigFile = "config.json",
        LogFile = "hardware-log.txt"
    },

    new()
    {
        Id = 2,
        DeviceId = "ESP32-002",
        Photo = "deployment-photo.jpg",
        ConfigFile = "sensor-config.json",
        LogFile = "error-log.txt"
    }
 ];

        [HttpGet]
        public IActionResult GetAttachment()
        {
            return Ok(AttachmentData);
        }

        [HttpDelete("{id}")]
        public IActionResult DeleteAttachment(int id)
        {
            var uploads = AttachmentData.FirstOrDefault(s => s.Id == id);

            if (uploads == null)
            {
                return NotFound();
            }

            AttachmentData.Remove(uploads);

            return NoContent();
        }
    }
}