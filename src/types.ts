export type Player = 'X' | 'O';
export type Space = Player | '_'; // underscore is an unoccupied space
export type Board = Record<Player, Set<number>>;
export type Distance = [deltaRow: number, deltaCol: number]
