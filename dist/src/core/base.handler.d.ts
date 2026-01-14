export interface BaseContext {
    errors: string[];
}
export declare abstract class BaseHandler<TContext extends BaseContext> {
    private nextHandler?;
    setNext(handler: BaseHandler<TContext>): BaseHandler<TContext>;
    handle(context: TContext): Promise<TContext>;
    protected abstract process(context: TContext): Promise<void> | void;
}
