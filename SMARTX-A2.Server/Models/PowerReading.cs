namespace SMARTX_A2.Server.Models
{
    public class PowerReading
    {
        public double Watts { get; set; }

        public static PowerReading operator +(PowerReading a, PowerReading b)
        {
            return new PowerReading
            {
                Watts = a.Watts + b.Watts
            };
        }
    }
}