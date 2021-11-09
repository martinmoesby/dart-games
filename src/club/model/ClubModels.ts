export interface ApplicationUser {
    userId:string,
    joinedClub:boolean,
    name:string,
    email:string,
    memberNumber:number
}

export interface Club {
    name:string,
    email:string,
    admin:ApplicationUser,
    streetName?:string,
    streetNo?:string,
    zipCode?:string,
    city?:string,
    phone?:string
    organizationNumber?:number,
    members?:ApplicationUser[]
}

export interface Events {
    
}