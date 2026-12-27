using Microsoft.EntityFrameworkCore;
using SMARTX_A2.Server.AVL_Tree;
using SMARTX_A2.Server.Data;
using SMARTX_A2.Server.Graph;
using SMARTX_A2.Server.Hubs;
using SMARTX_A2.Server.Services;


namespace SMARTX_A2.Server
{
    public class Program
    {
        public static void Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);

            // Add services to the container.
            builder.Services.AddControllers();

            // Allow React/Vite frontend to access the API
            builder.Services.AddCors(options =>
            {
                options.AddPolicy("AllowReact", policy =>
                {
                    policy
                        .AllowAnyOrigin()
                        .AllowAnyHeader()
                        .AllowAnyMethod();
                });
            });

            builder.Services.AddDbContext<SmartXDbContext>(options =>
                options.UseSqlServer(
                    builder.Configuration.GetConnectionString("DefaultConnection")));

            builder.Services.AddSingleton<CommandStreamService>();

            builder.Services.AddSingleton<AlertService>();

            builder.Services.AddSingleton<TelemetryProcessingService>();

            builder.Services.AddSingleton<RecommendationService>();

            builder.Services.AddSingleton<AVLTree>();

            builder.Services.AddSingleton<SMARTX_A2.Server.Graph.Graph>();

            builder.Services.AddSignalR();

            var app = builder.Build();

            // Add sample network data
            var networkGraph = app.Services.GetRequiredService<SMARTX_A2.Server.Graph.Graph>();

            if (!networkGraph.GetNodes().Any())
            {
                // Add ESP32 devices
                networkGraph.AddNode(new GraphNode
                {
                    Id = 1,
                    DeviceName = "ESP32-01",
                    IsOnline = true
                });

                networkGraph.AddNode(new GraphNode
                {
                    Id = 2,
                    DeviceName = "ESP32-02",
                    IsOnline = true
                });

                networkGraph.AddNode(new GraphNode
                {
                    Id = 3,
                    DeviceName = "ESP32-03",
                    IsOnline = true
                });

                networkGraph.AddNode(new GraphNode
                {
                    Id = 4,
                    DeviceName = "ESP32-04",
                    IsOnline = true
                });

                networkGraph.AddNode(new GraphNode
                {
                    Id = 5,
                    DeviceName = "ESP32-05",
                    IsOnline = false
                });

                // Add wireless connections with energy costs
                networkGraph.AddEdge(1, 2, 12.5);
                networkGraph.AddEdge(1, 3, 8.2);
                networkGraph.AddEdge(2, 3, 5.4);
                networkGraph.AddEdge(2, 4, 10.5);
                networkGraph.AddEdge(3, 4, 6.3);
                networkGraph.AddEdge(4, 5, 9.8);
            }

            // CORS
            app.UseCors("AllowReact");


            app.MapHub<TelemetryHub>("/telemetryHub");

            app.UseDefaultFiles();
            app.MapStaticAssets();

            app.UseHttpsRedirection();

            app.UseAuthorization();

            app.MapControllers();

            app.MapFallbackToFile("/index.html");

            app.Run();
        }
    }
}