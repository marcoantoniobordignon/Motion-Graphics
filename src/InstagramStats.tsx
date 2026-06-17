import React from 'react';
import {
	AbsoluteFill,
	interpolate,
	spring,
	useCurrentFrame,
	useVideoConfig,
} from 'remotion';

const AGE_DATA = [
	{label: '13-17', value: 1.4},
	{label: '18-24', value: 21.5},
	{label: '25-34', value: 35.3},
	{label: '35-44', value: 24.5},
	{label: '45-54', value: 12.2},
	{label: '55-64', value: 3.7},
	{label: '+65', value: 1.1},
];

const MEN_PCT = 52.7;
const WOMEN_PCT = 47.2;

const BLUE = '#1d9bf0';
const DARK_BLUE = '#0a3a6b';
const TRACK = '#eef0f2';
const TEXT = '#0a0a0a';
const MUTED = '#8a8d91';

export const InstagramStats: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	const barsStart = 20;
	const donutStart = 110;

	return (
		<AbsoluteFill
			style={{
				background: 'white',
				fontFamily:
					'-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif',
				color: TEXT,
				padding: '40px 50px',
			}}
		>
			<Header />

			<FilterRow />

			<TabsRow />

			<div style={{marginTop: 30, display: 'flex', flexDirection: 'column', gap: 28}}>
				{AGE_DATA.map((item, i) => {
					const delay = barsStart + i * 6;
					return (
						<AgeBar
							key={item.label}
							label={item.label}
							target={item.value}
							delay={delay}
							frame={frame}
							fps={fps}
						/>
					);
				})}
			</div>

			<div
				style={{
					height: 1,
					background: '#e5e7eb',
					margin: '50px 0 30px',
				}}
			/>

			<SexSection frame={frame} fps={fps} startFrame={donutStart} />
		</AbsoluteFill>
	);
};

const Header: React.FC = () => (
	<div
		style={{
			display: 'flex',
			alignItems: 'center',
			justifyContent: 'space-between',
			marginBottom: 30,
		}}
	>
		<span style={{fontSize: 36, fontWeight: 600}}>‹</span>
		<span style={{fontSize: 30, fontWeight: 700}}>Seguidores</span>
		<span
			style={{
				width: 32,
				height: 32,
				borderRadius: '50%',
				border: `2px solid ${TEXT}`,
				display: 'inline-flex',
				alignItems: 'center',
				justifyContent: 'center',
				fontSize: 18,
				fontWeight: 700,
			}}
		>
			i
		</span>
	</div>
);

const FilterRow: React.FC = () => (
	<div
		style={{
			display: 'flex',
			justifyContent: 'space-between',
			alignItems: 'center',
			padding: '14px 0',
			borderBottom: '1px solid #e5e7eb',
		}}
	>
		<div
			style={{
				border: '1px solid #d1d5db',
				borderRadius: 10,
				padding: '12px 22px',
				fontSize: 24,
				fontWeight: 600,
			}}
		>
			Últimos 7 días ⌄
		</div>
		<div style={{fontSize: 26, fontWeight: 600}}>28 jun. - 4 jul.</div>
	</div>
);

const TabsRow: React.FC = () => (
	<div style={{display: 'flex', gap: 12, marginTop: 22}}>
		<Tab label="Todos" active />
		<Tab label="Hombres" />
		<Tab label="Mujeres" />
	</div>
);

const Tab: React.FC<{label: string; active?: boolean}> = ({label, active}) => (
	<div
		style={{
			padding: '10px 22px',
			borderRadius: 999,
			background: active ? '#e7f2fe' : '#f1f3f5',
			color: active ? BLUE : TEXT,
			fontSize: 22,
			fontWeight: 600,
		}}
	>
		{label}
	</div>
);

type BarProps = {
	label: string;
	target: number;
	delay: number;
	frame: number;
	fps: number;
};

const AgeBar: React.FC<BarProps> = ({label, target, delay, frame, fps}) => {
	const localFrame = Math.max(0, frame - delay);

	const progress = spring({
		fps,
		frame: localFrame,
		config: {damping: 18, stiffness: 80, mass: 0.8},
	});

	const current = target * progress;
	const widthPct = (current / 40) * 100;

	return (
		<div>
			<div style={{fontSize: 24, color: '#222', marginBottom: 10}}>{label}</div>
			<div
				style={{
					display: 'flex',
					alignItems: 'center',
					gap: 20,
				}}
			>
				<div
					style={{
						flex: 1,
						height: 10,
						background: TRACK,
						borderRadius: 5,
						overflow: 'hidden',
					}}
				>
					<div
						style={{
							width: `${Math.min(widthPct, 100)}%`,
							height: '100%',
							background: BLUE,
							borderRadius: 5,
						}}
					/>
				</div>
				<div
					style={{
						fontSize: 26,
						fontWeight: 700,
						minWidth: 110,
						textAlign: 'right',
					}}
				>
					{current.toFixed(1).replace('.', ',')}%
				</div>
			</div>
		</div>
	);
};

const SexSection: React.FC<{frame: number; fps: number; startFrame: number}> = ({
	frame,
	fps,
	startFrame,
}) => {
	const local = Math.max(0, frame - startFrame);

	const progress = spring({
		fps,
		frame: local,
		config: {damping: 20, stiffness: 70},
	});

	const men = MEN_PCT * progress;
	const women = WOMEN_PCT * progress;

	return (
		<div>
			<div style={{fontSize: 30, fontWeight: 800}}>Sexo</div>
			<div style={{fontSize: 22, color: MUTED, marginTop: 4}}>
				de tus seguidores
			</div>

			<div
				style={{
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'space-around',
					marginTop: 40,
				}}
			>
				<LegendItem
					value={men}
					label="Hombres"
					color={BLUE}
					align="right"
				/>
				<Donut menPct={men} womenPct={women} />
				<LegendItem
					value={women}
					label="Mujeres"
					color={DARK_BLUE}
					align="left"
				/>
			</div>
		</div>
	);
};

const LegendItem: React.FC<{
	value: number;
	label: string;
	color: string;
	align: 'left' | 'right';
}> = ({value, label, color, align}) => (
	<div style={{textAlign: align}}>
		<div style={{fontSize: 38, fontWeight: 800}}>
			{value.toFixed(1).replace('.', ',')}%
		</div>
		<div
			style={{
				fontSize: 22,
				color: MUTED,
				marginTop: 4,
				display: 'flex',
				alignItems: 'center',
				justifyContent: align === 'left' ? 'flex-start' : 'flex-end',
				gap: 8,
			}}
		>
			{align === 'right' && <span>{label}</span>}
			<span
				style={{
					width: 12,
					height: 12,
					borderRadius: '50%',
					background: color,
					display: 'inline-block',
				}}
			/>
			{align === 'left' && <span>{label}</span>}
		</div>
	</div>
);

const Donut: React.FC<{menPct: number; womenPct: number}> = ({
	menPct,
	womenPct,
}) => {
	const size = 200;
	const stroke = 26;
	const radius = (size - stroke) / 2;
	const circ = 2 * Math.PI * radius;

	const total = Math.max(menPct + womenPct, 0.001);
	const menLen = (menPct / 100) * circ;
	const womenLen = (womenPct / 100) * circ;

	return (
		<svg width={size} height={size} style={{transform: 'rotate(-90deg)'}}>
			<circle
				cx={size / 2}
				cy={size / 2}
				r={radius}
				fill="none"
				stroke={TRACK}
				strokeWidth={stroke}
			/>
			<circle
				cx={size / 2}
				cy={size / 2}
				r={radius}
				fill="none"
				stroke={BLUE}
				strokeWidth={stroke}
				strokeDasharray={`${menLen} ${circ}`}
				strokeDashoffset={0}
			/>
			<circle
				cx={size / 2}
				cy={size / 2}
				r={radius}
				fill="none"
				stroke={DARK_BLUE}
				strokeWidth={stroke}
				strokeDasharray={`${womenLen} ${circ}`}
				strokeDashoffset={-menLen}
			/>
		</svg>
	);
};
