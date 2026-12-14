import { 
    Controller, 
    Get, 
    Param, 
    Query, 
    ParseIntPipe,
    Body,
    Post,
} from '@nestjs/common';
import type { Area, Restaurant } from './restaurants.types.js';
import { RestaurantsService } from './restaurants.service.js';
import { createRestaurantDto } from './dto/create-restaurant.dto.js';

 
@Controller("restaurants")
export class RestaurantsController {
    constructor(private readonly restaurants: RestaurantsService) {}
 
    @Get()
        findAll(@Query("area") area?: Area) { 
            return this.restaurants.findAll(area); 
        }
    
    @Get(":id")
        findOne(@Param("id", ParseIntPipe) id: number) { 
            return this.restaurants.findOne(id); 
        }
    
    @Post()
        create(@Body() dto: createRestaurantDto): Restaurant {
            return this.restaurants.create(dto);
        }
}
