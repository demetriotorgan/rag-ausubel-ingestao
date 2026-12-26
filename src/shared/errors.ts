export class AppError extends Error {
  constructor(message: string) {
    super(message);
    this.name = new.target.name;
  }
}

export class ConfigError extends AppError {};

export function errorType(error: unknown): string {
    return error instanceof Error ? error.name : 'erro desconhecido';
};

export class PdfExtractionError extends AppError {};
