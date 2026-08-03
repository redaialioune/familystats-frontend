import Text from "@components/Text";
import MemberCard from "@components/MemberCard";
import PlusCard from "@components/PlusCard";
import { useEffect, useState } from "react";
import axios, { type AxiosResponse } from "axios";
import { USER_URL } from "@utils/constants";
import type { User } from "@core/user";
import type { CardData } from "@dashboard/types";
import { ModalBuilder } from "@modals/ModalBuilder";
import InputModal from "@modals/InputModal";
import { API } from "@api";
import type { Member } from "@core/member";

function defaultUser(): User {
  return { id: -1, username: "", email: "", createdAt: new Date(), photo: null };
}

function convertToDate(data: string): Date {
  const [sYear, sMonth, sDay] = data.split("-");
  const year = parseInt(sYear);
  const month = parseInt(sMonth);
  const day = parseInt(sDay);

  return new Date(year, month, day);
}

function getAge(born: Date): number {
  return new Date().getFullYear() - born.getFullYear();
}

function getBehaviour(note: number): string {
  if (note < 5) {
    return "Poor";
  }
  if (note < 10) {
    return "Bad";
  }
  if (note < 14) {
    return "Good";
  }
  if (note < 17) {
    return "Better";
  }

  return "Excellent";
}

function Dashboard() {
  const [cards, setCards] = useState<CardData[]>([]);
  // eslint-disable-next-line
  const [_, setUser] = useState<User>(defaultUser());
  const [loading, setLoading] = useState(true);
  
  const pushCard = (data: CardData) => setCards([...cards, data]);

  function getCard(data: Member): CardData {
    const card: CardData = {
      name: `${data.firstName} ${data.familyName}`,
      born: new Date(),
      age: getAge(new Date()),
      behaviour: getBehaviour(data.behaviour),
      note: data.behaviour
    };

    return card;
  }

  async function onPlusClick() {
    const options = new ModalBuilder("Add Member")
      .addTextInput("first", "The first name of the family member", "First Name", /^[A-Z][a-zA-Z]+$/)
      .addTextInput("last", "The last name of the family member", "Last Name", /^[A-Z][a-zA-Z]+$/)
      .addDateInput("born", "The date when the family member was born");

    options.addErrorMessage("first", "First name should start with an uppercase letter and should only have alphabetical letters and no spaces.");
    options.addErrorMessage("last", "Last name should start with an uppercase letter and should only have alphabetical letters and no spaces.");

    const data = await InputModal.show(options.get());
    if (data == undefined) {
      return;
    }

    const born = convertToDate(data.born);
    pushCard({
      name: `${data.first} ${data.last}`,
      born: born,
      age: getAge(born),
      behaviour: "Excellent",
      note: 20
    });

    const resp = await API.members.create({ 
      firstName: data.first,
      familyName: data.last,
      born: born
    });

    console.log(resp.id);
  }

  async function loadMembers() {
    const members = await API.members.getAll();
    const memCards: CardData[] = [];
    for (const member of members) {
      memCards.push(getCard(member));
    }

    setCards(memCards);
  }

  // TODO: might be a general utility function (also used for sign up and sign in)
  async function getUser() {
    const result: AxiosResponse | undefined = await axios.get(USER_URL, {
      withCredentials: true
    }).catch(() => {
      return undefined;
    });

    if (result == undefined) {
      window.location.href = "/signin";
      return;
    }

    setUser(result.data);
    // TODO: might remove soon!
    await new Promise((resolve) => setTimeout(resolve, 100));
    setLoading(false);
  }

  useEffect(() => {
    void (async() => { await getUser(); })();
    void (async() => { await loadMembers(); })();
  }, []);

  if (loading) {
    return (
      <div className="flex pt-10 h-[62vh] justify-center items-center">
        <Text className="font-black text-6xl md:text-8xl">Loading...</Text>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-4 pt-4 justify-center">
      {cards.map((card, index) => (
        <MemberCard info={card} id={index} />
      ))}
      <PlusCard onClick={onPlusClick} />
    </div>
  );
}

export default Dashboard;