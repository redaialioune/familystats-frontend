import Text from "@components/Text";

function NotFound() {
  return (
    <div className="flex flex-col h-[calc(100dvh-14rem)] items-center justify-center space-y-4">
      <title>404 (Not Found)</title>
      <Text className="text-9xl font-bold scale-150">404</Text>
      <Text className="text-lg font-bold opacity-60 scale-125">This page does not exist.</Text>
    </div>
  );
}

export default NotFound;