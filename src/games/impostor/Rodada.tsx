import { Empate } from './Empate';
import { Falas } from './Falas';
import { Revelacao } from './Revelacao';
import { useImpostorStore } from './store';
import { Votacao } from './Votacao';

export function Rodada() {
  const fase = useImpostorStore((estado) => estado.fase);
  if (fase === 'revelacao') return <Revelacao />;
  if (fase === 'falas') return <Falas />;
  if (fase === 'votacao') return <Votacao />;
  if (fase === 'empate') return <Empate />;
  return null;
}
