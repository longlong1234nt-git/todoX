// phần này để khi code thì chỉ cần ghi filtertype + value => dễ nhớ dễ dùng

export const FilterType = {
    all: "All",
    active: "Active",
    completed: "Completed",
};


export const options = [

    {
        value: "today",
        label: "Today",
    },
    {
        value: "week",
        label: "Week",

    },
    {
        value: "month",
        label: "Month",
    },
    {
        value: "year",
        label: "Year",
    },

];

export const visibleTaskLimit = 4;