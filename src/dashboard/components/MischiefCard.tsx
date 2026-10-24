import Card from "@components/Card";
import type { Mischief } from "@core/mischief";

type MischiefCardProps = {
	mischief: Mischief
}

function MischiefCard({ mischief }: MischiefCardProps) {
	return (
		<Card key={mischief.id} className="w-full">

		</Card>
	)
}

export default MischiefCard;