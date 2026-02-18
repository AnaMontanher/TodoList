import Badge from "../componentes/badge";
import Button from "../componentes/button";
import ButtonIcon from "../componentes/buttonIcon";
import Card from "../componentes/card";
import Container from "../componentes/container";
import Icon from "../componentes/icon";
import InputCheckbox from "../componentes/input-checkbox";
import InputText from "../componentes/input-text";
import Skeleton from "../componentes/skeleton";
import Text from "../componentes/text";
import TrashIcon from "../assets/icons/Trash-Regular.svg?react";
import CheckIcon from "../assets/icons/Check-Regular.svg?react";
import Pencil from "../assets/icons/PencilSimple-Regular.svg?react";
import PlusIcon from "../assets/icons/Plus-Regular.svg?react";
import SpinnerIcon from "../assets/icons/spinner.svg?react";
import XIcon from "../assets/icons/X-Regular.svg?react";

export default function PageComponents() {
  return (
    <Container>
      <div className="grid gap-3">
        <div className=" flex flex-col gap-2">
          <Text as="p" variant="body-sm-bold" className="text-pink-base">
            OláMundo
          </Text>
          <Text as="p" className="text-green-base">
            OláMundo
          </Text>
          <Text as="p" className="text-pink-base">
            OláMundo
          </Text>
          <Text as="p" variant="body-md-bold" className="">
            OláMundo
          </Text>
          <Text>Levar o Dog para passear</Text>
        </div>
        <div className="flex gap-1">
          <Icon svg={TrashIcon} className="fill-pink-base" />
          <Icon svg={CheckIcon} /> <Icon svg={PlusIcon} />
          <Icon svg={SpinnerIcon} animate />
          <Icon svg={SpinnerIcon} className="animate-spin" />
          <Icon svg={Pencil} />
          <Icon svg={XIcon} />
        </div>
        <div className="flex gap-1">
          <Badge variant="secondary">5</Badge>{" "}
          <Badge variant="primary">2 de 5</Badge>
          <Badge loading></Badge>
        </div>
        <div>
          <Button icon={PlusIcon} className="fill-pink-base">
            Nova Tarefa
          </Button>
        </div>{" "}
        <div className=" flex gap-1">
          <ButtonIcon icon={TrashIcon}></ButtonIcon>
          <ButtonIcon icon={TrashIcon} variant="secondary"></ButtonIcon>
          <ButtonIcon icon={TrashIcon} variant="tertiary"></ButtonIcon>{" "}
          <ButtonIcon loading icon={TrashIcon} variant="tertiary"></ButtonIcon>
        </div>
        <div>
          <InputText />
        </div>
        <div>
          <InputCheckbox />
          <InputCheckbox loading />
        </div>
        <div>
          <Card size="md">Olá Mundo</Card>
        </div>
        <div className="space-y-2">
          <Skeleton className="h-6" />
          <Skeleton className="h-6" />
          <Skeleton className="w-96 h-6" />
        </div>
      </div>
    </Container>
  );
}
