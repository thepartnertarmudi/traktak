import React from 'react';
import {
	AbsoluteFill,
	interpolate,
	spring,
	useCurrentFrame,
	useVideoConfig,
} from 'remotion';

export const TestVideo: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps, durationInFrames} = useVideoConfig();

	const titleSpring = spring({
		frame,
		fps,
		config: {damping: 14, stiffness: 90},
	});
	const titleY = interpolate(titleSpring, [0, 1], [80, 0]);
	const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
		extrapolateRight: 'clamp',
	});

	const subtitleOpacity = interpolate(frame, [30, 55], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	const progress = interpolate(frame, [0, durationInFrames - 1], [0, 1], {
		extrapolateRight: 'clamp',
	});

	const hue = interpolate(frame, [0, durationInFrames], [210, 270]);

	return (
		<AbsoluteFill
			style={{
				background: `linear-gradient(160deg, hsl(${hue}, 70%, 18%), hsl(${hue + 60}, 75%, 32%))`,
				justifyContent: 'center',
				alignItems: 'center',
				fontFamily:
					'-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
				color: '#ffffff',
				padding: 60,
			}}
		>
			<div
				style={{
					transform: `translateY(${titleY}px)`,
					opacity: titleOpacity,
					fontSize: 84,
					fontWeight: 800,
					textAlign: 'center',
					lineHeight: 1.15,
				}}
			>
				Test Render Video
			</div>
			<div
				style={{
					opacity: subtitleOpacity,
					marginTop: 36,
					fontSize: 40,
					fontWeight: 500,
					textAlign: 'center',
					color: 'rgba(255,255,255,0.85)',
				}}
			>
				GitHub Actions + Remotion
			</div>
			<div
				style={{
					position: 'absolute',
					left: 60,
					right: 60,
					bottom: 90,
					height: 14,
					borderRadius: 7,
					backgroundColor: 'rgba(255,255,255,0.25)',
					overflow: 'hidden',
				}}
			>
				<div
					style={{
						width: `${progress * 100}%`,
						height: '100%',
						borderRadius: 7,
						backgroundColor: '#ffffff',
					}}
				/>
			</div>
		</AbsoluteFill>
	);
};
