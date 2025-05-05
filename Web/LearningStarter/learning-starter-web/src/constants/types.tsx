//This type uses a generic (<T>).  For more information on generics see: https://www.typescriptlang.org/docs/handbook/2/generics.html
//You probably wont need this for the scope of this class :)
export type ApiResponse<T> = {
  data: T;
  errors: ApiError[];
  hasErrors: boolean;
};

export type ApiError = {
  property: string;
  message: string;
};

export type AnyObject = {
  [index: string]: any;
};

export type UserDto = {
  id: number;
  firstName: string;
  lastName: string;
  userName: string;
};

export type TaskGetDto = {
  id: number;
  title: string;
  description: string;
  projectId: number;
  assignedToUserId: number;
  sprintId: number;
  statusId: number;
};

export type TaskCreateUpdateDto = {
  title: string;
  description: string;
  projectId: number;
  assignedToUserId: number;
  sprintId: number;
  statusId: number;
};

export type TaskStatusGetDto = {
  id : number;
  name: string;
};


export type ProjectGetDto ={
  endDate: string;
  id: number;
  name: string;
  description: string;
  createDate: string; 
  updateDate: string;
  endDate: string;
  isCompleted: boolean;
}
export type ProjectCreateUpdateDto ={
  endDate: string;
  name: string;
  description: string;
  createDate: string;
  updateDate: string;
  endDate: string;
  isCompleted: boolean;
};
export type SprintGetDto = {
  id: number;
  name: string;
  projectId: number;
  startDate: string;  
  endDate: string;
  createdDate: string;
  description: string;
  isCompleted:boolean;
};

export type SprintCreateUpdateDto = {
  id: number;
  name: string;
  projectId: number;
  startDate: string;  
  endDate: string;
  createdDate: string;
  description: string;
  isCompleted:boolean;
};

export type TaskEventGetDto = {
        id: number;
        taskId: number;
        userId: number;
        eventDescription: string;
        createdAt: string;
};