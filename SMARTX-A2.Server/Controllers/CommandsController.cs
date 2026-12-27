using Microsoft.AspNetCore.Mvc;
using SMARTX_A2.Server.Models;
using SMARTX_A2.Server.Services;

namespace SMARTX_A2.Server.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CommandsController : ControllerBase
    {
        private readonly CommandStreamService _service;

        public CommandsController(CommandStreamService service)
        {
            _service = service;
        }

        // Undo the last command
        [HttpPost("undo")]
        public IActionResult UndoCommand()
        {
            var command = _service.UndoLastCommand();

            if (command == null)
            {
                return BadRequest("There are no commands to undo.");
            }

            return Ok(new
            {
                message = "Command undone successfully.",
                command
            });
        }

        // Send a command to a device
        [HttpPost]
        public IActionResult SendCommand(
            [FromBody] DeviceCommand command)
        {
            if (string.IsNullOrWhiteSpace(command.DeviceId)
                || string.IsNullOrWhiteSpace(command.CommandType)
                || string.IsNullOrWhiteSpace(command.NewValue))
            {
                return BadRequest("Invalid command.");
            }

            if (_service.GetDevice(command.DeviceId) == null)
            {
                return NotFound("Device not found.");
            }

            try
            {
                string state = _service.ProcessCommand(command);

                return Ok(new
                {
                    message = "Command processed successfully.",
                    command,
                    state
                });
            }
            catch (ArgumentException ex)
            {
                return BadRequest(ex.Message);
            }
        }

        // View command history
        [HttpGet("history")]
        public IActionResult GetCommandHistory()
        {
            return Ok(_service.GetCommandHistory());
        }
    }
}