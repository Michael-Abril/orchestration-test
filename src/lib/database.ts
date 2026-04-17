// Varity database — auto-generated
import { db } from '@varity-labs/sdk';
import type { Client } from '@/types';

export const clients = () => db.collection<Client>('clients');
