namespace SMARTX_A2.Server.Models
{
    public class DeploymentNode
    {
        public string Name { get; set; } = string.Empty;

        public List<DeploymentNode> Children { get; set; }
            = new();
    }
}