
using Microsoft.AspNetCore.Mvc;
using SMARTX_A2.Server.Services;

namespace SMARTX_A2.Server.Controllers
{
    [ApiController]
    [Route("api/alerts")]
    public class AlertsController : ControllerBase
    {
        private readonly AlertService _alertService;

        public AlertsController(AlertService alertService)
        {
            _alertService = alertService;
        }

        [HttpGet]
        public IActionResult GetActiveAlerts()
        {
            return Ok(_alertService.GetActiveAlerts());
        }

        [HttpPost("resolve")]
        public IActionResult ResolveAlert(
            [FromQuery] string deviceId,
            [FromQuery] string alertType)
        {
            bool resolved = _alertService.ResolveAlert(
                deviceId,
                alertType);

            if (!resolved)
            {
                return NotFound("Active alert not found.");
            }

            return Ok(new { message = "Alert resolved successfully." });
        }
    }
}
