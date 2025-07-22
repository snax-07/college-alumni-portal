// components/SplineBackground.tsx
import Spline from '@splinetool/react-spline';

export default function SplineBackground() {
  return (
    <div className="absolute inset-0 -z-10">
<Spline
        scene="https://prod.spline.design/Fl4jykG1ubsh-fI8/scene.splinecode" 
      />
    </div>
  );
}