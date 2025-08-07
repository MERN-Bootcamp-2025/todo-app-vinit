



export enum status {
 TOTO = 'todo',
 INPROGRESS='inprogress',
 ONHOLD='onhold',
 DONE='done',
 WILLNOTDO='willnotdo'

}

export enum priority{
    LOW='low',
    MEDIUM='medium',
    HIGH='high',
    CRITICAL='critical'
}


export interface ITodo {
  id?:string;
  title?: string;
  description?: string;
  status?: status;
  proprity?: priority;
  expectedCompletion?:Date;
  user_id?:string;
  is_deleted:Boolean;
  createdAt?: Date;
  updatedAt?: Date;
}