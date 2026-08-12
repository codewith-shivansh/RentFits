

const PlaceholderPage = ({ title, badge }: { title: string, badge?: number }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">{title}</h1>
      <p className="text-gray-500">This page is under construction.</p>
      {badge && <p className="mt-4 text-primary font-medium">You have {badge} new items here.</p>}
    </div>
  );
};

export default PlaceholderPage;
