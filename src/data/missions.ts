export const missions = {
    login: {
        title: "설명서 웹에 오신 것을 환영합니다",
        description: "아래의 로그인 버튼을 눌러주세요.",
        goal: "목표: 물건을 올려 팔아봅시다.",
        dialogue: "안녕하세요! 오늘부터 온라인 판매를 담당하시죠? 우선 쇼핑몰에 로그인해 주세요.",
    },
    write: {
        title: "로그인 완료!",
        description: "이제 주문서를 작성해 보세요. 아래의 글쓰기 버튼을 눌러주세요.",
        goal: "목표: 주문서 작성",
        dialogue: "로그인하셨군요! 오늘 판매할 상품 정보를 핸드폰으로 보내드렸어요. 확인하고 주문서를 작성해 주세요.",
    },
    viewOrderList: {
        title: "주문서 작성 완료!",
        description: "작성한 주문서를 확인해 보세요. 내홈피 바로가기를 눌러주세요.",
        goal: "목표: 내 주문서 목록 보기",
        dialogue: "주문서가 만들어졌네요. 내홈피에서 판매 상품을 확인해 볼까요?",
    },
    placeOrder: {
        title: "판매중인 주문서를 확인해 봅시다!",
        description: "판매중인 주문서를 하나 눌러 확인해 주세요.",
        goal: "목표: 판매중인 주문서 확인하기",
        dialogue: "고객이 주문하기 전에 직접 주문이 잘 되는지 확인해 주세요.",
    },
    notification: {
        title: "새로운 주문이 들어왔어요!",
        description: "오른쪽 휴대폰에 도착한 알림을 확인해 주세요.",
        goal: "목표: 휴대폰 알림 확인하기",
    },
    viewOrders: {
        title: "주문 내역을 확인해 봅시다!",
        description: "아래의 주문조회 버튼을 눌러주세요.",
        goal: "목표: 주문조회 화면 열기",
    },
};

export type Mission = keyof typeof missions;