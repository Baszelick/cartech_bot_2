declare module 'sdk/db' {
  interface ColumnBuilder {
    primaryKey(options?: { autoIncrement?: boolean }): ColumnBuilder;
    notNull(): ColumnBuilder;
    unique(): ColumnBuilder;
    default(value: unknown): ColumnBuilder;
  }

  type Table = Record<string, ColumnBuilder>;

  interface RunResult {
    rowsAffected: number;
    lastInsertRowid: number;
    rows: unknown[];
  }

  interface SelectBuilder {
    from(table: Table): SelectBuilder;
    where(condition: unknown): SelectBuilder;
    all(): Promise<unknown[]>;
    get(): Promise<unknown | null>;
  }

  interface InsertBuilder {
    values(data: Record<string, unknown>): InsertBuilder;
    run(): Promise<RunResult>;
    returning(): Promise<unknown[]>;
    onConflictDoNothing(options: { target: ColumnBuilder }): InsertBuilder;
  }

  interface UpdateBuilder {
    set(data: Record<string, unknown>): UpdateBuilder;
    where(condition: unknown): UpdateBuilder;
    run(): Promise<RunResult>;
    returning(): Promise<unknown[]>;
  }

  export interface Database {
    select(): SelectBuilder;
    insert(table: Table): InsertBuilder;
    update(table: Table): UpdateBuilder;
  }

  export class EndpointError extends Error {
    constructor(description: string, options?: { code?: string });
  }

  export function integer(
    name: string,
    options?: {
      mode?: 'timestamp' | 'timestamp_ms';
    },
  ): ColumnBuilder;

  export function text(name: string): ColumnBuilder;

  export function boolean(name: string): ColumnBuilder;

  interface IndexBuilder {
    on(...columns: ColumnBuilder[]): IndexBuilder;
    where(condition: unknown): IndexBuilder;
  }

  export function index(name: string): IndexBuilder;
  export function uniqueIndex(name: string): IndexBuilder;
  export function check(name: string, condition: unknown): unknown;
  export function table<T extends Table>(
    name: string,
    columns: T,
    constraints?: (columns: T) => Record<string, unknown>,
  ): T;

  export function sql(strings: TemplateStringsArray, ...values: unknown[]): unknown;

  export function eq(column: ColumnBuilder, value: unknown): unknown;
}
