export const EmptyState = ({ message }: { message: string }) => (
  <div className="flex items-center justify-center h-32 border-2 border-dashed rounded-lg">
    <p className="text-gray-500">{message}</p>
  </div>
);
