using System.ComponentModel.DataAnnotations;


namespace Api.Models {
    public class TaskItem
    {
        public int Id { get; set; }
        public string Description { get; set; } = string.Empty;
        public string Date { get; set; }
        public bool IsCompleted { get; set; }
    }
}