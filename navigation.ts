export type NodeType='corridor'|'room'|'qr_point'|'stairs';
export interface Floor{id:number;name:string;floor_number:number;image_url:string;image_width:number;image_height:number;}
export interface Node{id:number;floor_id:number;x_percent:number|null;y_percent:number|null;type:NodeType;room_number:string|null;title:string|null;keywords:string|null;description:string|null;is_hidden:boolean;is_placed:boolean;}
export interface Edge{id:number;from_node_id:number;to_node_id:number;weight:number;is_blocked:boolean;}
export interface Event{id:number;is_active:boolean;title:string;description:string|null;banner_image_url:string|null;target_node_id:number|null;}
export interface RouteResponse{success:boolean;distance:number;nodes:number[];}
