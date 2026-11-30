import * as migration_20261015_121333_baseline from './20261015_121333_baseline';
import * as migration_20261130_051851_resumes_collection from './20261130_051851_resumes_collection';

export const migrations = [
  {
    up: migration_20261015_121333_baseline.up,
    down: migration_20261015_121333_baseline.down,
    name: '20261015_121333_baseline',
  },
  {
    up: migration_20261130_051851_resumes_collection.up,
    down: migration_20261130_051851_resumes_collection.down,
    name: '20261130_051851_resumes_collection'
  },
];
