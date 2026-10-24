import type { Mischief } from "@core/mischief";
import { roundNum, toNumber } from "@utils/general";
import { useState } from "react";
import Card from "@components/Card";
import Input from "@components/Input";
import Text from "@components/Text";

type MischiefCardProps = {
	mischief: Mischief
}

function MischiefCard({ mischief }: MischiefCardProps) {
	const [precision, setPrecision] = useState<number>(2);
	function changePrecision(e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>) {
		if (e.target.value == "") { // holy hack
			setPrecision(mischief.deduction.toString().length);
			return;
		}

		const num = toNumber(e.target.value);
		if (num === undefined || num < 1) {
			setPrecision(2);
			return;
		}

		if (Number.isNaN(roundNum(mischief.deduction, num))) {
			setPrecision(2);
			return;
		}

		setPrecision(num);
	}

	return (
		<Card key={mischief.id} className="flex flex-col w-[98%] md:w-[99%] h-auto p-2">
			<Text className="font-black text-xl">ID: {mischief.id}</Text>
			<div className="flex flex-row space-x-1">
				<Text className="font-semibold">Comment: </Text>
				<Text>{mischief.comment}</Text>
			</div>
			<div className="flex flex-row space-x-1">
				<Text className="font-semibold">Deduction: </Text>
				<Text>{roundNum(mischief.deduction, precision)}</Text>
			</div>
			<div className="flex flex-col space-y-1">
				<Text className="font-semibold">Deduction Precision: </Text>
				<Input onChange={changePrecision} type="number" defaultValue={2} />
			</div>
		</Card>
	)
}

export default MischiefCard;