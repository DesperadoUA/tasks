export interface BaseContext {
  errors: string[];
}

export abstract class BaseHandler<TContext extends BaseContext> {
  private nextHandler?: BaseHandler<TContext>;

  setNext(handler: BaseHandler<TContext>): BaseHandler<TContext> {
    this.nextHandler = handler;
    return handler;
  }

  async handle(context: TContext): Promise<TContext> {
    if (context.errors && context.errors.length > 0) {
      return context;
    }

    await this.process(context);

    if (context.errors && context.errors.length > 0) {
      return context;
    }

    if (this.nextHandler) {
      return this.nextHandler.handle(context);
    }

    return context;
  }

  protected abstract process(context: TContext): Promise<void> | void;
}
