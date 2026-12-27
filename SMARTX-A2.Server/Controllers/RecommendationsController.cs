
using Microsoft.AspNetCore.Mvc;
using SMARTX_A2.Server.Services;

namespace SMARTX_A2.Server.Controllers
{
    [ApiController]
    [Route("api/suggestions")]
    public class RecommendationsController : ControllerBase
    {
        private readonly CommandStreamService _service;
        private readonly RecommendationService _recommendationService;

        public RecommendationsController(
            CommandStreamService service,
            RecommendationService recommendationService)
        {
            _service = service;
            _recommendationService = recommendationService;
        }

        [HttpGet]
        public IActionResult GetSuggestions()
        {
            var history = _service.GetHistory();

            var suggestions =
                _recommendationService.GenerateRecommendations(history);

            return Ok(suggestions);
        }
    }
}
