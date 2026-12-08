import { docker } from "@/server/constants";
import packageInfo from "../../../package.json";
import { readdirSync } from "node:fs";
import { join } from "node:path";
import { getServiceContainer } from "@/server/utils/docker/utils";

const updateIsAvailable = async () => {
	try {
		const service = await getServiceContainer("lucent");

		const localImage = await docker.getImage(getLucentImage()).inspect();
		return localImage.Id !== service?.ImageID;
	} catch (error) {
		return false;
	}
};

export const getLucentImage = () => {
	return "lucent-codeworks/lucent:latest";
};

export const pullLatestRelease = async () => {
	try {
		await docker.pull(getLucentImage(), {});
		const newUpdateIsAvailable = await updateIsAvailable();
		return newUpdateIsAvailable;
	} catch (error) {}

	return false;
};
export const getLucentVersion = () => {
	return packageInfo.version;
};

interface TreeDataItem {
	id: string;
	name: string;
	type: "file" | "directory";
	children?: TreeDataItem[];
}

export const readDirectory = (dirPath: string): TreeDataItem[] => {
	const items = readdirSync(dirPath, { withFileTypes: true });
	return items.map((item) => {
		const fullPath = join(dirPath, item.name);
		if (item.isDirectory()) {
			return {
				id: fullPath,
				name: item.name,
				type: "directory",
				children: readDirectory(fullPath),
			};
		}
		return {
			id: fullPath,
			name: item.name,
			type: "file",
		};
	});
};
