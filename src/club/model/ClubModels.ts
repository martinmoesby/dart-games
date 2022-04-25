export interface ApplicationUser {
    userId:string,
    joinedClub:boolean,
    name?:string,
    email:string,
    memberNumber?:number
}

export interface Club {
    name:string,
    streetName?:string,
    streetNumber?:string,
    zip?:string,
    city?:string,
    owner:ApplicationUser,
    members:ApplicationUser[]
}

export interface Events {
    
}