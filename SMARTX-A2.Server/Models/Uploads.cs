namespace SMARTX_A2.Server.Models
{
    public class Uploads
    {
        public int Id { get; set; }

        public string DeviceId { get; set; } = string.Empty;

        public string? Photo { get; set; }

        public string? ConfigFile { get; set; }

        public string? LogFile { get; set; }


    }
}
