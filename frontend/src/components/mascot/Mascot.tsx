import mascotWave from '../../assets/mascot-wave.svg';

type MascotProps = {
  message?: string;
};

export const Mascot = ({ message }: MascotProps) => (
  <div className="flex items-center gap-4">
    <img src={mascotWave} alt="BrightByte mascot" className="h-16 w-16" />
    {message && <p className="text-base font-semibold text-sky-800">{message}</p>}
  </div>
);
