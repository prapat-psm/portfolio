import * as migration_20261015_121333_baseline from './20261015_121333_baseline';
import * as migration_20261130_051851_resumes_collection from './20261130_051851_resumes_collection';
import * as migration_20261208_072846_resume_global from './20261208_072846_resume_global';
import * as migration_20261208_121351_profile_global from './20261208_121351_profile_global';
import * as migration_20261208_142109_full_stack_p1 from './20261208_142109_full_stack_p1';

export const migrations = [
  {
    up: migration_20261015_121333_baseline.up,
    down: migration_20261015_121333_baseline.down,
    name: '20261015_121333_baseline',
  },
  {
    up: migration_20261130_051851_resumes_collection.up,
    down: migration_20261130_051851_resumes_collection.down,
    name: '20261130_051851_resumes_collection',
  },
  {
    up: migration_20261208_072846_resume_global.up,
    down: migration_20261208_072846_resume_global.down,
    name: '20261208_072846_resume_global',
  },
  {
    up: migration_20261208_121351_profile_global.up,
    down: migration_20261208_121351_profile_global.down,
    name: '20261208_121351_profile_global',
  },
  {
    up: migration_20261208_142109_full_stack_p1.up,
    down: migration_20261208_142109_full_stack_p1.down,
    name: '20261208_142109_full_stack_p1'
  },
];
