import {
    IsBoolean,
    isBoolean,
    IsIn,
    isIn,
    IsOptional,
    IsString,
    isString,
    Length
} from "class-validator"
import { AREAS, type Area } from "../restaurants.types.js"

export class createRestaurantDto {

    @IsString()
    @Length(2, 80)
    name!: string;

    @IsIn(AREAS)
    area!: Area;

    @IsBoolean()
    @IsOptional()
    isOpen?: boolean;
}


