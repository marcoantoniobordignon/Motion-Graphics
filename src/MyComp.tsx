import React from 'react';
import {
	AbsoluteFill,
	interpolate,
	spring,
	useCurrentFrame,
	useVideoConfig,
	Sequence,
} from 'remotion';

type Props = {
	title: string;
	subtitle: string;
};

export const MyComp: React.FC<Props> = ({title, subtitle}) => {
	const frame = useCurrentFrame();
	const {fps, durationInFrames, width, height} = useVideoConfig();

	const bgShift = interpolate(frame, [0, durationInFrames], [0, 360], {
		extrapolateRight: 'clamp',
	});

	return (
		<AbsoluteFill
			style={{
				background: `linear-gradient(${bgShift}deg, #0f172a 0%, #1e3a8a 50%, #7c3aed 100%)`,
				fontFamily: 'system-ui, -apple-system, sans-serif',
			}}
		>
			<FloatingCircles />

			<AbsoluteFill
				style={{
					justifyContent: 'center',
					alignItems: 'center',
					flexDirection: 'column',
				}}
			>
				<Sequence from={10}>
					<Title text={title} />
				</Sequence>

				<Sequence from={40}>
					<Subtitle text={subtitle} />
				</Sequence>

				<Sequence from={70}>
					<ProgressBar />
				</Sequence>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

const Title: React.FC<{text: string}> = ({text}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	const scale = spring({frame, fps, config: {damping: 12, stiffness: 100}});
	const opacity = interpolate(frame, [0, 15], [0, 1], {
		extrapolateRight: 'clamp',
	});

	return (
		<h1
			style={{
				fontSize: 140,
				fontWeight: 900,
				color: 'white',
				margin: 0,
				transform: `scale(${scale})`,
				opacity,
				letterSpacing: -4,
				textShadow: '0 10px 40px rgba(0,0,0,0.4)',
			}}
		>
			{text}
		</h1>
	);
};

const Subtitle: React.FC<{text: string}> = ({text}) => {
	const frame = useCurrentFrame();

	const y = interpolate(frame, [0, 20], [40, 0], {
		extrapolateRight: 'clamp',
	});
	const opacity = interpolate(frame, [0, 20], [0, 1], {
		extrapolateRight: 'clamp',
	});

	return (
		<p
			style={{
				fontSize: 48,
				color: '#e0e7ff',
				margin: '20px 0 0 0',
				transform: `translateY(${y}px)`,
				opacity,
				fontWeight: 300,
			}}
		>
			{text}
		</p>
	);
};

const ProgressBar: React.FC = () => {
	const frame = useCurrentFrame();
	const progress = interpolate(frame, [0, 90], [0, 100], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	return (
		<div
			style={{
				marginTop: 80,
				width: 600,
				height: 8,
				background: 'rgba(255,255,255,0.15)',
				borderRadius: 4,
				overflow: 'hidden',
			}}
		>
			<div
				style={{
					width: `${progress}%`,
					height: '100%',
					background: 'linear-gradient(90deg, #f472b6, #fbbf24)',
					borderRadius: 4,
				}}
			/>
		</div>
	);
};

const FloatingCircles: React.FC = () => {
	const frame = useCurrentFrame();
	const circles = Array.from({length: 12}, (_, i) => i);

	return (
		<AbsoluteFill>
			{circles.map((i) => {
				const seed = i / circles.length;
				const x = 100 + seed * 1720 + Math.sin(frame / 30 + i) * 60;
				const y = 100 + ((i * 137) % 880) + Math.cos(frame / 40 + i) * 40;
				const size = 40 + (i % 4) * 30;

				return (
					<div
						key={i}
						style={{
							position: 'absolute',
							left: x,
							top: y,
							width: size,
							height: size,
							borderRadius: '50%',
							background: 'rgba(255,255,255,0.08)',
							backdropFilter: 'blur(8px)',
						}}
					/>
				);
			})}
		</AbsoluteFill>
	);
};
