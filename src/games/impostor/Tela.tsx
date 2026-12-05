import { Resultado } from './Resultado';
import { Rodada } from './Rodada';
import { Setup } from './Setup';
import { useImpostorStore } from './store';

export function Tela() {
  const fase = useImpostorStore((estado) => estado.fase);
  if (fase === 'preparo') return <Setup />;
  if (fase === 'resultado') return <Resultado />;
  return <Rodada />;
}
