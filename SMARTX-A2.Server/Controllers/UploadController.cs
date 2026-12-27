using Microsoft.AspNetCore.Mvc;
using SMARTX_A2.Server.Models;

namespace SMARTX.Server.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class UploadController : ControllerBase
    {
        [HttpPost]
        public IActionResult UploadFiles(
    [FromForm] IFormFile? photo,
    [FromForm] IFormFile? configFile,
    [FromForm] IFormFile? logFile,
    [FromForm] string deviceId)
        {
            var attachment = new Uploads
            {
                Id = AttachmentController.AttachmentData.Count + 1,
                DeviceId = deviceId,
                Photo = photo?.FileName,
                ConfigFile = configFile?.FileName,
                LogFile = logFile?.FileName
            };

            AttachmentController.AttachmentData.Add(attachment);

            return Ok(attachment);
        }
    }
}