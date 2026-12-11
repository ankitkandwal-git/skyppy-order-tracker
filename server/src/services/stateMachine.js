

const transition = {
    PLACED :["ACCEPTED"],
    ACCEPTED: ["PICKED_UP"],
    PICKED_UP: ["DELIVERED"],
    DELIVERED:[]
}

const isValidateTransition = (currentStatus,nextStatus) =>{
    return transition[currentStatus]?.includes(nextStatus);
}

export{transition,isValidateTransition};