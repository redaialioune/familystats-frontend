import Text from "@components/Text";
import { useParams } from "react-router-dom";

function MischiefPage() {
  const { id } = useParams();

  return (
    <Text>ID: {id}</Text>
  )
}

export default MischiefPage;