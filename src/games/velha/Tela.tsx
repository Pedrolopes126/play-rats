import { Resultado } from './Resultado';
import { Rodada } from './Rodada';
import { Setup } from './Setup';
import { useVelhaStore } from './store';

export function Tela() {
  const fase = useVelhaStore((estado) => estado.fase);
  if (fase === 'preparo') return <Setup />;
  if (fase === 'resultado') return <Resultado />;
  return <Rodada />;
}
