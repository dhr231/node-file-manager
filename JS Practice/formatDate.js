function formatDate(dateStr){
    const dateObj= new Date(dateStr);
    if(isNaN(dateObj.getTime())){
        return "Invalid DAte";
    }

    const year =dateObj.getFullYear();
    const month=dateObj.getMonth();
    const day = dateObj.getDate();

    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    return `{day} $monthNames(month) $(year)`;
}