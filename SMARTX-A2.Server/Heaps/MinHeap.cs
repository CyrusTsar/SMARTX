
using SMARTX_A2.Server.Graph;

namespace SMARTX_A2.Server.Heaps
{
    public class MinHeap
    {
        private List<GraphEdge> heap = new List<GraphEdge>();

        public int Count => heap.Count;

        // Insert a new connection
        public void Insert(GraphEdge edge)
        {
            heap.Add(edge);
            HeapifyUp(heap.Count - 1);
        }

        // Get and remove the connection with the lowest energy cost
        public GraphEdge? ExtractMin()
        {
            if (heap.Count == 0)
                return null;

            GraphEdge min = heap[0];

            heap[0] = heap[heap.Count - 1];
            heap.RemoveAt(heap.Count - 1);

            if (heap.Count > 0)
                HeapifyDown(0);

            return min;
        }

        // Move an element upwards to maintain the heap
        private void HeapifyUp(int index)
        {
            while (index > 0)
            {
                int parent = (index - 1) / 2;

                if (heap[parent].EnergyCost <= heap[index].EnergyCost)
                    break;

                Swap(parent, index);

                index = parent;
            }
        }

        // Move an element downwards to maintain the heap
        private void HeapifyDown(int index)
        {
            while (true)
            {
                int left = (2 * index) + 1;
                int right = (2 * index) + 2;
                int smallest = index;

                if (left < heap.Count &&
                    heap[left].EnergyCost < heap[smallest].EnergyCost)
                {
                    smallest = left;
                }

                if (right < heap.Count &&
                    heap[right].EnergyCost < heap[smallest].EnergyCost)
                {
                    smallest = right;
                }

                if (smallest == index)
                    break;

                Swap(index, smallest);

                index = smallest;
            }
        }

        // Swap two elements
        private void Swap(int first, int second)
        {
            GraphEdge temp = heap[first];
            heap[first] = heap[second];
            heap[second] = temp;
        }
    }
}
