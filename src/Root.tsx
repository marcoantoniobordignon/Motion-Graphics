import React from 'react';
import {Composition} from 'remotion';
import {MyComp} from './MyComp';
import {InstagramStats} from './InstagramStats';

export const Root: React.FC = () => {
	return (
		<>
			<Composition
				id="InstagramStats"
				component={InstagramStats}
				durationInFrames={180}
				width={1080}
				height={1920}
				fps={30}
				defaultProps={{}}
			/>
			<Composition
				id="MyComp"
				component={MyComp}
				durationInFrames={180}
				width={1920}
				height={1080}
				fps={30}
				defaultProps={{
					title: 'Motion Graphics',
					subtitle: 'Powered by Remotion',
				}}
			/>
		</>
	);
};
