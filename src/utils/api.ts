import { API } from "@api";

export async function validateUser(status: "ok" | "error", redirect: string, setLoading?: React.Dispatch<React.SetStateAction<boolean>>) {
	const user = await API.user.get();
  if (user.status == status) {
		window.location.href = redirect;
		return;
	}

	if (setLoading === undefined) return;
	setLoading(false);
}