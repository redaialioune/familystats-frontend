import type { Mischief } from "@core/mischief";
import { roundNum, toNumber } from "@utils/general";
import { useState } from "react";
import Card from "@components/Card";
import Input from "@components/Input";
import Text from "@components/Text";
import Button from "@components/Button";
import EditIcon from "@dashboard/icons/EditIcon";
import DeleteIcon from "@dashboard/icons/DeleteIcon";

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
			<div>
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
			</div>
			<div className="mt-3 flex flex-row space-x-2">
				<Button style="accent" className="h-9 w-auto flex flex-row p-1 pr-2 items-center">
					<EditIcon className="" />
					<Text className="">Edit</Text>
				</Button>
				<Button style="accent" className="h-[2.30rem] w-auto flex flex-row p-1 pr-2 items-center bg-red-700">
					<DeleteIcon className="" />
					<Text>Delete</Text>
				</Button>
			</div>
		</Card>
	)
}

export default MischiefCard;