import type { ChipProps } from "@tscircuit/props";

const pinLabels = {
	pin1: ["_POS"],
	pin2: ["_NEG"],
} as const;

export const BUZZER = (props: ChipProps<typeof pinLabels>) => {
	return (
		<chip
			pinLabels={pinLabels}
			supplierPartNumbers={{
				jlcpcb: ["C409837"],
			}}
			schHeight={1}
			schWidth={0.4}
			schPinArrangement={{
				topSide: ["pin2"],
				bottomSide: ["pin1"],
			}}
			manufacturerPartNumber="YS_MBZ9042C05R42"
			footprint={
				<footprint>
					<platedhole
						portHints={["pin1"]}
						pcbX="-1.99999600000001mm"
						pcbY="0mm"
						outerDiameter="1.7999964mm"
						holeDiameter="0.9999979999999999mm"
						shape="circle"
					/>
					<platedhole
						portHints={["pin2"]}
						pcbX="1.9999959999998964mm"
						pcbY="0mm"
						outerDiameter="1.7999964mm"
						holeDiameter="0.9999979999999999mm"
						shape="circle"
					/>
					<silkscreentext
						text="_POS"
						pcbX="-4.0398700000000645mm"
						pcbY="-0.9888220000000274mm"
						anchorAlignment="bottom_left"
						fontSize="2.032mm"
					/>
				</footprint>
			}
			cadModel={{
				objUrl:
					"https://modelcdn.tscircuit.com/easyeda_models/download?uuid=d082d18207014a40ac386997eb13ede9&pn=C409837",
				rotationOffset: { x: 0, y: 0, z: 90 },
				positionOffset: { x: 0, y: 0, z: 0 },
			}}
			{...props}
		/>
	);
};
