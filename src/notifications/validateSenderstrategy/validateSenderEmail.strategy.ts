import { validateStrategyInterface } from './validateSender.strategy.interface.js'
import {  checkIfEmailInString } from '../helpers/validEmail.js'
import { BadRequestException } from '@nestjs/common'

export  class validateSenderEmailStrategy implements  validateStrategyInterface{ 
    validate(payload: string): boolean {
        if(checkIfEmailInString(payload)){
            return true
        }
        throw new BadRequestException(`${payload} is not a valid email`)
    }
}